 // Add this function to detect YouTube URLs and handle them
        function isYouTubeUrl(url) {
            return url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
        }

        function getYouTubeEmbedUrl(url) {
            const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)[1];
            return `https://www.youtube.com/embed/${videoId}`;
        }

        // Update your createPostElement function to handle YouTube URLs
        function createPostElement(post, index) {
            const postDiv = document.createElement('div');
            postDiv.className = 'user-post';
            postDiv.style.animationDelay = `${index * 0.1}s`;

            // ... existing header code ...

            // Post body
            const postBody = document.createElement('div');
            postBody.className = 'post-body';
            
            if (post.text) {
                const textPara = document.createElement('p');
                textPara.textContent = post.text;
                postBody.appendChild(textPara);
            }
            
            if (post.media) {
                if (post.media.type === 'image') {
                    const img = document.createElement('img');
                    img.src = post.media.url;
                    img.alt = 'Post image';
                    postBody.appendChild(img);
                } else if (post.media.type === 'video') {
                    // Check if it's a YouTube URL
                    if (isYouTubeUrl(post.media.url)) {
                        const youtubeEmbed = document.createElement('div');
                        youtubeEmbed.className = 'youtube-embed';
                        youtubeEmbed.innerHTML = `
                            <iframe 
                                src="${getYouTubeEmbedUrl(post.media.url)}" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen>
                            </iframe>
                        `;
                        postBody.appendChild(youtubeEmbed);
                    } else {
                        // Regular video
                        const video = document.createElement('video');
                        video.controls = true;
                        video.src = post.media.url;
                        video.style.width = '100%';
                        postBody.appendChild(video);
                    }
                }
            }
            
            postDiv.appendChild(postBody);

            // ... rest of your existing code ...
        }