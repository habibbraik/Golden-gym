// import { useState } from 'react';
// import { toast } from 'react-toastify';
// import  customFetch  from '../utils/customFetch'
// function ImageUpload({handleUpload}) {
//   const [file, setFile] = useState(null);
//   const [message, setMessage] = useState('');

//   const handleFileChange = (event) => {
//     setFile(event.target.files[0]);
//   };

//   const handleUpload = async () => {
//     if (!file) {
//       setMessage('Please select an image to upload.');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('image', file);

//     try {
//       const response = await customFetch.post('/products/uploadImage', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data'
//         }
//       });

//       if (response.status === 200) {
//         setMessage(`<img src="${response.data.image}" alt="Uploaded Image">`);
//         // Redirect to another page after successful upload
//         toast('/success');
//       } else {
//         setMessage(response.data.message || 'Failed to upload image.');
//       }
//     } catch (error) {
//       console.error('Error uploading image:', error);
//       setMessage('An error occurred while uploading the image.');
//     }
//   };

//   return (
//     <div>
//       <h2>Upload Image</h2>
//       <form>
//         <input type="file" onChange={handleFileChange} />
//         <button type="button">Upload Image</button>
//       </form>
//       <div>{message}</div>
//     </div>
//   );
// }

// export default ImageUpload;
