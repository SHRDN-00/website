
const shareCvButton = document.querySelector("#share-cv");

if (shareCvButton) {
    const shareStatus = document.querySelector("#share-status");
    const pdfUrl = new URL("CV_Ewan_Tomkinson.pdf", document.baseURI).href;

    shareCvButton.addEventListener("click", async () => {
        shareStatus.textContent = "";

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Ewan Tomkinson - CV",
                    text: "Ewan Tomkinson's CV",
                    url: pdfUrl
                });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }

        try {
            await navigator.clipboard.writeText(pdfUrl);
            shareStatus.textContent = "CV link copied to clipboard.";
        } catch {
            window.prompt("Copy this link to share the CV:", pdfUrl);
        }
    });
}
