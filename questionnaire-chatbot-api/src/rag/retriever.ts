import { VectorStoreRetriever } from "@langchain/core/vectorstores";
import dotenv from "dotenv";
import { createVectorStore } from "./vectorization";

dotenv.config();

export async function createRetriever(): Promise<VectorStoreRetriever> {


  const vectorStore = await createVectorStore()

  const retriever = vectorStore.asRetriever();

  return retriever;
}

// test code

// const retrieverChain = await createRetriever();

// const context = await retrieverChain.invoke("What is langchain?");

// console.log("context", context);
