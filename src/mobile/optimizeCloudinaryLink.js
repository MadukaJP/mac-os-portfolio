export function optimizeCloudinaryVideo(url) {
    if (!url) return url;
  
    // Add transformation if not already present
    let updated = url.includes("/upload/")
      ? url.replace("/upload/", "/upload/f_auto,q_auto/")
      : url;
  
    // Remove extension (Cloudinary can auto-serve best format)
    updated = updated.replace(/\.(mov|mp4|webm)(\?.*)?$/, "");
  
    return updated;
  }


export function optimizeCloudinaryImage(url) {
    if (!url) return url;
  
    // Add transformation if not already present
    let updated = url.includes("/upload/")
      ? url.replace("/upload/", "/upload/f_auto,q_auto/")
      : url;
  
    // Optional: you can also strip extension (Cloudinary will handle it)
    updated = updated.replace(/\.(jpg|jpeg|png|webp)(\?.*)?$/, "");
  
    return updated;
  }