import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION_STRING);
    console.log("Ket noi CSDL thanh cong");
  } catch (error) {
    console.error("Loi khi ket noi CSDL ", error);
    process.exit(1); // exit with error
  }
};

export default connectDB;
