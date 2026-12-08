const C=import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,P=import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
export async function upload(file,kind='image'){
  if(!C||!P)throw new Error('Cloudinary is not configured (see README).');
  const ok=kind==='image'?/^image\/(jpeg|png|webp|gif)$/:/^audio\//;
  if(!ok.test(file.type))throw new Error('Unsupported file type.');
  if(file.size>(kind==='image'?8:15)*1048576)throw new Error('File too large.');
  const f=new FormData();f.append('file',file);f.append('upload_preset',P);
  const r=await fetch(`https://api.cloudinary.com/v1_1/${C}/${kind==='image'?'image':'video'}/upload`,{method:'POST',body:f});
  if(!r.ok)throw new Error('Upload failed.');return (await r.json()).secure_url;
}
