// ============================================================
// Bài 09-10: Dự án — Hệ thống Chat (giống fastchat-backend!)
// ------------------------------------------------------------
// 📖 Bài này tái hiện cấu trúc database của fastchat-backend
//    bằng Mongoose. So sánh với:
//    - fastchat-backend/src/models/User.js
//    - fastchat-backend/src/models/Message.js
//    - fastchat-backend/src/models/Conversation.js
//
// Chạy: npm run bai09
// ============================================================

import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose, { Schema, model, type Document, type Types } from "mongoose";

async function khoiTao() {
  const server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri(), { dbName: "chat_app" });
  return async () => {
    await mongoose.connection.close();
    await server.stop();
  };
}

// ============================================================
// 1. User Schema
// ============================================================
interface IUser extends Document {
  username: string;
  email: string;
  avatar?: string;
  is_online: boolean;
  last_seen: Date;
}
const UserSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
    },
    email: { type: String, required: true, unique: true, lowercase: true },
    avatar: { type: String, default: "default.png" },
    is_online: { type: Boolean, default: false },
    last_seen: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);
const User = model<IUser>("User", UserSchema);

// ============================================================
// 2. Conversation Schema
// ============================================================
interface IConversation extends Document {
  participants: Types.ObjectId[]; // mảng user ids
  is_group: boolean;
  group_name?: string;
  last_message?: Types.ObjectId;
  last_activity: Date;
}
const ConversationSchema = new Schema<IConversation>(
  {
    participants: [{ type: Schema.Types.ObjectId, ref: "User" }],
    is_group: { type: Boolean, default: false },
    group_name: String,
    last_message: { type: Schema.Types.ObjectId, ref: "Message" },
    last_activity: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);
const Conversation = model<IConversation>("Conversation", ConversationSchema);

// ============================================================
// 3. Message Schema
// ============================================================
interface IMessage extends Document {
  conversation_id: Types.ObjectId;
  sender_id: Types.ObjectId;
  content: string;
  message_type: "text" | "image" | "file";
  is_read: boolean;
  read_by: Types.ObjectId[];
}
const MessageSchema = new Schema<IMessage>(
  {
    conversation_id: {
      type: Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },
    sender_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true, maxlength: 5000 },
    message_type: {
      type: String,
      enum: ["text", "image", "file"],
      default: "text",
    },
    is_read: { type: Boolean, default: false },
    read_by: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true, versionKey: false },
);
// Index để lấy messages của conversation hiệu quả
MessageSchema.index({ conversation_id: 1, createdAt: -1 });
const Message = model<IMessage>("Message", MessageSchema);

// ============================================================
// Dữ liệu và bài tập
// ============================================================
async function main() {
  const stop = await khoiTao();
  console.log("📚 BÀI 09-10: DỰ ÁN HỆ THỐNG CHAT\n");
  try {
    // Tạo users
    const users = await User.create([
      { username: "an_nguyen", email: "an@chat.com", is_online: true },
      { username: "binh_tran", email: "binh@chat.com", is_online: false },
      { username: "chi_le", email: "chi@chat.com", is_online: true },
    ]);
    console.log("Tạo", users.length, "users");

    // Tạo conversation giữa An và Bình
    const conv = await Conversation.create({
      participants: [users[0]._id, users[1]._id],
      is_group: false,
    });

    // Gửi messages
    const msgs = await Message.create([
      {
        conversation_id: conv._id,
        sender_id: users[0]._id,
        content: "Chào Bình!",
      },
      {
        conversation_id: conv._id,
        sender_id: users[1]._id,
        content: "Chào An!",
      },
      {
        conversation_id: conv._id,
        sender_id: users[0]._id,
        content: "Bạn khoẻ không?",
      },
    ]);

    // Cập nhật last_message của conversation
    await Conversation.findByIdAndUpdate(conv._id, {
      last_message: msgs[msgs.length - 1]._id,
      last_activity: new Date(),
    });

    // ---- Bài tập ----

    // TODO 1: Lấy tất cả messages của conversation, populate sender_id (lấy username + avatar)
    // Gợi ý: Message.find({ conversation_id: conv._id }).sort({ createdAt: 1 }).populate('sender_id', 'username avatar')

    // TODO 2: Đánh dấu tất cả messages là đã đọc bởi user[1] (Bình)
    // Gợi ý: Message.updateMany({ conversation_id }, { $addToSet: { read_by: users[1]._id } })

    // TODO 3: Lấy danh sách conversations của user[0] (An), kèm thông tin last_message
    // Gợi ý: Conversation.find({ participants: users[0]._id }).populate('last_message')

    // TODO 4: Tạo group conversation (is_group: true, group_name: 'Nhóm học MongoDB')
    // với cả 3 users, gửi 2 messages

    // TODO 5: Viết aggregation pipeline lấy top 5 conversation có nhiều messages nhất
    // Gợi ý: $group conversation_id, $count, $sort, $limit

    console.log(
      "\n✅ DỰ ÁN CHAT SETUP HOÀN TẤT — điền TODO bên trên để hoàn thiện!",
    );
  } finally {
    await stop();
  }
}
await main();
