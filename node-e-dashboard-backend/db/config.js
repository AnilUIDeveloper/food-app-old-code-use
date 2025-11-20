const mongoose = require("mongoose");

//  mongoose.connect("mongodb+srv://abc:abc@cluster0.zgzpb.mongodb.net/Cluster0?retryWrites=true&w=majority&appName=Cluster0", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
mongoose.connect(
  "mongodb+srv://foodApp:htbnOcsM3ps6TOdq@cluster0.ww2rull.mongodb.net/demoDB?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
);
