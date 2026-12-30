export function downloadFile(blob, fileName) {

    // Create temporary URL

    const url = URL.createObjectURL(blob);


    // Create an anchor element

    const link = document.createElement("a");


    // Set download properties

    link.href = url;

    link.download = fileName;


    // Add link to document

    document.body.appendChild(link);


    // Trigger download

    link.click();


    // Remove temporary element

    link.remove();


    // Release temporary URL

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 10000);

}