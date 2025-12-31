import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

/**
 * Loads a PDF, splits it into chunks, embeds them,
 * and stores them in a vector store.
 *
 * @param {string} pdfPath - Path to the PDF file
 * @param {number} chunkSize - Size of text chunks
 * @param {number} chunkOverlap - Overlap between chunks
 */
export async function loadPdfDocuments(
    pdfPath: string,
    chunkSize = 1000,
    chunkOverlap = 200
) {
    const loader = new PDFLoader(pdfPath);
    const docs = await loader.load();


    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize,
        chunkOverlap,
    });
    const splitDocs = await splitter.splitDocuments(docs);
    console.log(splitDocs.slice(0, 5));


    return splitDocs;
}
