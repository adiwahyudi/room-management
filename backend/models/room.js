import mongoose from 'mongoose';
const { Schema } = mongoose;

const roomSchema = new Schema({
    name: { type: String, required: [true, "Name is Required"] },
    type: { type: String, required: [true, "Type is Required"] },
    price: { type: Number, required: [true, "Price is Required"], min: [1, "Price must be higher than 0"] },
}, { versionKey: false });

const Room = mongoose.model('rooms', roomSchema);

export default Room;    