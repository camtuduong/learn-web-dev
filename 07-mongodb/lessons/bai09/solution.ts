// ĐÁP ÁN — Bài 09: Dự án Chat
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

interface IUser extends Document {
  username: string;
  email: string;
  avatar: string;
  is_online: boolean;
  last_seen: Date;
}
const UserSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    avatar: { type: String, default: "default.png" },
    is_online: Boolean,
    last_seen: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false },
);
const User = model<IUser>("User", UserSchema);

interface IConversation extends Document {
  participants: Types.ObjectId[];
  is_group: boolean;
  group_name?: string;
  last_message?: Types.ObjectId;
}
const ConversationSchema = new Schema<IConversation>(
  {
    participants: [{ type: Schema.Types.ObjectId, ref: "User" }],
    is_group: { type: Boolean, default: false },
    group_name: String,
    last_message: { type: Schema.Types.ObjectId, ref: "Message" },
  },
  { timestamps: true, versionKey: false },
);
const Conversation = model<IConversation>("Conversation", ConversationSchema);

interface IMessage extends Document {
  conversation_id: Types.ObjectId;
  sender_id: Types.ObjectId;
  content: string;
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
    content: { type: String, required: true },
    read_by: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true, versionKey: false },
);
MessageSchema.index({ conversation_id: 1, createdAt: -1 });
const Message = model<IMessage>("Message", MessageSchema);

async function main() {
  const stop = await khoiTao();
  console.log("📚 ĐÁP ÁN BÀI 09: CHAT APP\n");
  try {
    const users = await User.create([
      { username: "an_nguyen", email: "an@chat.com", is_online: true },
      { username: "binh_tran", email: "binh@chat.com", is_online: false },
      { username: "chi_le", email: "chi@chat.com", is_online: true },
    ]);
    const conv = await Conversation.create({
      participants: [users[0]._id, users[1]._id],
      is_group: false,
    });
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
    await Conversation.findByIdAndUpdate(conv._id, {
      last_message: msgs[msgs.length - 1]._id,
    });

    // TODO 1
    const t1 = await Message.find({ conversation_id: conv._id })
      .sort({ createdAt: 1 })
      .populate("sender_id", "username avatar");
    console.log(
      "TODO1 messages:",
      t1.map(
        (m) => `${(m.sender_id as unknown as IUser).username}: ${m.content}`,
      ),
    );

    // TODO 2
    await Message.updateMany(
      { conversation_id: conv._id },
      { $addToSet: { read_by: users[1]._id } },
    );
    const daDoc = await Message.findOne({ conversation_id: conv._id });
    console.log("TODO2 read_by count:", daDoc?.read_by.length);

    // TODO 3
    const t3 = await Conversation.find({ participants: users[0]._id }).populate(
      "last_message",
    );
    console.log(
      "TODO3 convs of An:",
      t3.length,
      "last msg:",
      (t3[0]?.last_message as unknown as IMessage)?.content,
    );

    // TODO 4: group chat
    const group = await Conversation.create({
      participants: users.map((u) => u._id),
      is_group: true,
      group_name: "Nhóm học MongoDB",
    });
    await Message.create([
      {
        conversation_id: group._id,
        sender_id: users[0]._id,
        content: "Chào cả nhóm!",
      },
      {
        conversation_id: group._id,
        sender_id: users[2]._id,
        content: "Xin chào!",
      },
    ]);
    console.log("TODO4 group tạo:", group.group_name);

    // TODO 5: aggregation top conversations by message count
    const t5 = await Message.aggregate([
      { $group: { _id: "$conversation_id", so_msg: { $sum: 1 } } },
      { $sort: { so_msg: -1 } },
      { $limit: 5 },
    ]);
    console.log("TODO5 top convs:", t5);
  } finally {
    await stop();
  }
}
await main();
