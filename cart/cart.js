

        // Initialize an array to store image data URLs
        const uploadedImages = [];

        document.getElementById('fileInput').addEventListener('change', function(event) {
            const files = event.target.files;
            const preview = document.getElementById('preview');
        
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
        
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
        
                    reader.onload = function(e) {
                        const dataURL = e.target.result;
                        
                        // Store the image data URL in the array
                        uploadedImages.push(dataURL);
        
                        // Create an image element and set its source to the data URL
                        const img = document.createElement('img');
                        img.src = dataURL;
                        img.style.maxWidth = '200px';
                        img.style.margin = '5px';
                        img.style.border = '1px solid #ccc';
                        img.style.padding = '5px';
        
                        // Append the image to the preview container
                        preview.appendChild(img);
        
                        // Log the image data URL to the console
                        console.log('Image Data URL:', dataURL);
                    };
        
                    reader.readAsDataURL(file);
                }
            }
        });
        
        