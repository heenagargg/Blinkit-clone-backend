import { v2 as cloudinary } from 'cloudinary';

const CLOUDINARY_CLOUD_NAME=process.env.CLOUDINARY_CLOUD_NAME
const CLOUDINARY_API_KEY=process.env.CLOUDINARY_API_KEY
const CLOUDINARY_API_SECRET_KEY=process.env.CLOUDINARY_API_SECRET_KEY

cloudinary.config({
    cloud_name:CLOUDINARY_CLOUD_NAME,
    api_key:CLOUDINARY_API_KEY,
    api_secret:CLOUDINARY_API_SECRET_KEY
})

const uploadImageCloudinary=async(image)=>{
    const buffer=image?.buffer || Buffer.from(await image.arrayBuffer())
    const uploadImage=await new Promise((resolve,reject)=>{
        cloudinary.uploader.upload_stream({
            folder:"blinkey"
        },(error,uploadResult)=>{
            return resolve(uploadResult)
        }).end(buffer)
    })

    return uploadImage
}

export default uploadImageCloudinary