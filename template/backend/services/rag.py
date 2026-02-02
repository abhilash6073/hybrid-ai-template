"""RAG service for document retrieval and context augmentation."""

import uuid
from typing import List, Optional, Dict, Any

from supabase import create_client, Client

from config import settings
from services.embeddings import EmbeddingService


class RAGService:
    """
    Retrieval Augmented Generation service.
    
    Uses Supabase pgvector for vector storage and similarity search.
    """

    def __init__(self):
        """Initialize RAG service."""
        self.supabase: Client = create_client(
            settings.supabase_url,
            settings.supabase_service_key,
        )
        self.embedding_service = EmbeddingService()
        self.table_name = "documents"
        self.embedding_column = "embedding"
        self.content_column = "content"
        self.match_function = "match_documents"

    async def add_document(
        self,
        content: str,
        metadata: Optional[Dict[str, Any]] = None,
    ) -> str:
        """
        Add a document to the vector store.
        
        Args:
            content: Document text content
            metadata: Optional metadata (source, title, etc.)
            
        Returns:
            Document ID
        """
        doc_id = str(uuid.uuid4())
        
        # Generate embedding
        embedding = await self.embedding_service.embed(content)
        
        # Insert into Supabase
        self.supabase.table(self.table_name).insert({
            "id": doc_id,
            "content": content,
            "metadata": metadata or {},
            "embedding": embedding,
        }).execute()
        
        return doc_id

    async def add_documents(
        self,
        documents: List[Dict[str, Any]],
    ) -> List[str]:
        """
        Add multiple documents to the vector store.
        
        Args:
            documents: List of dicts with 'content' and optional 'metadata'
            
        Returns:
            List of document IDs
        """
        # Generate embeddings in batch
        contents = [doc["content"] for doc in documents]
        embeddings = await self.embedding_service.embed_batch(contents)
        
        # Prepare records
        records = []
        doc_ids = []
        
        for doc, embedding in zip(documents, embeddings):
            doc_id = str(uuid.uuid4())
            doc_ids.append(doc_id)
            records.append({
                "id": doc_id,
                "content": doc["content"],
                "metadata": doc.get("metadata", {}),
                "embedding": embedding,
            })
        
        # Batch insert
        self.supabase.table(self.table_name).insert(records).execute()
        
        return doc_ids

    async def search(
        self,
        query: str,
        top_k: Optional[int] = None,
        threshold: Optional[float] = None,
        filter_metadata: Optional[Dict[str, Any]] = None,
    ) -> List[Dict[str, Any]]:
        """
        Search for similar documents.
        
        Args:
            query: Search query text
            top_k: Number of results to return
            threshold: Minimum similarity threshold (0-1)
            filter_metadata: Optional metadata filter
            
        Returns:
            List of matching documents with similarity scores
        """
        top_k = top_k or settings.rag_top_k
        threshold = threshold or settings.rag_similarity_threshold
        
        # Generate query embedding
        query_embedding = await self.embedding_service.embed(query)
        
        # Call Supabase RPC function for similarity search
        response = self.supabase.rpc(
            self.match_function,
            {
                "query_embedding": query_embedding,
                "match_count": top_k,
                "match_threshold": threshold,
            }
        ).execute()
        
        results = []
        for row in response.data:
            # Apply metadata filter if provided
            if filter_metadata:
                row_metadata = row.get("metadata", {})
                if not all(row_metadata.get(k) == v for k, v in filter_metadata.items()):
                    continue
            
            results.append({
                "id": row["id"],
                "content": row["content"],
                "metadata": row.get("metadata", {}),
                "similarity": row.get("similarity", 0),
            })
        
        return results

    async def delete_document(self, doc_id: str) -> None:
        """Delete a document from the vector store."""
        self.supabase.table(self.table_name).delete().eq("id", doc_id).execute()

    async def update_document(
        self,
        doc_id: str,
        content: Optional[str] = None,
        metadata: Optional[Dict[str, Any]] = None,
    ) -> None:
        """Update a document in the vector store."""
        update_data = {}
        
        if content:
            update_data["content"] = content
            update_data["embedding"] = await self.embedding_service.embed(content)
        
        if metadata:
            update_data["metadata"] = metadata
        
        if update_data:
            self.supabase.table(self.table_name).update(update_data).eq("id", doc_id).execute()

    async def get_document(self, doc_id: str) -> Optional[Dict[str, Any]]:
        """Get a document by ID."""
        response = (
            self.supabase.table(self.table_name)
            .select("id, content, metadata")
            .eq("id", doc_id)
            .execute()
        )
        
        if response.data:
            return response.data[0]
        return None
