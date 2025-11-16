export  function chunkText (text, maxChunkSize = 8000) {
    const chunks = [];
    let start = 0;

    while(start < text.length){
        const end = start + maxChunkSize;

        const chunk = text.slice(start, end);

        chunks.push({
            index: chunks.length,
            content: chunk
        });

        start = end;
    }

    return chunks;
} 