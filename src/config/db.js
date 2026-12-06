import mongose from "mongoose";

function connectToDB() {
  try {
    mongose.connect(`${process.env.MONGO_URI}`);
    console.log("DB Connected Successfully");
  } catch (error) {
    console.log("Mongoose Connect Error ", error);
    process.exit(1);
  }
}

export default connectToDB;
