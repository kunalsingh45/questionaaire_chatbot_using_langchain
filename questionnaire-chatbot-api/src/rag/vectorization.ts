import dotenv from "dotenv";
import { loadDocuments } from "./loadDocuments";
import { splitDocuments } from "./splitDocuments";
import { OpenAIEmbeddings } from "@langchain/openai";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { loadPdfDocuments } from "./pdfLoader";

dotenv.config();

export async function createVectorStore() {

  const htmlDocs = await loadDocuments();
  // const pdfDocs = await loadPdfDocuments("MachineLearning-Lecture01.pdf");
  // const allDocs = [...htmlDocs, ...pdfDocs];
  const chunkedDocuments = await splitDocuments(htmlDocs);




  // OpenAI Embeddings LLM
  // Important Note: make sure the pinecone index is created with 1536 dimensions for openai embedding model
  // const embeddingLLM = new OpenAIEmbeddings({
  //   model: "text-embedding-3-small",
  // });

  // Google Gemini Embeddings LLM
  // Important Note: make sure the pinecone index is created with 3072 dimensions for google embedding model
  const embeddingLLM = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001",
    apiKey: process.env.GOOGLE_API_KEY,
  });

  const vectorStore = await MemoryVectorStore.fromDocuments(chunkedDocuments, embeddingLLM);
  // vectorStore.addDocuments(pdfDocument);

  // const vectorStore = await MemoryVectorStore.fromDocuments(pdfDocs, embeddingLLM);

  return vectorStore;
};