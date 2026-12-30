const cloudinary = require("./cloudinary");
const Post = require("../Models/postModel");
const Record = require("../Models/recordModel");
const ChatRoom = require("../Models/chatModel");

const IMAGE_URL =
  /^https:\/\/res\.cloudinary\.com\/([^/]+)\/image\/upload\/(?:v\d+\/)?(.+)\.[^./]+$/;

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isImageUsed = async (names) => {
  const pattern = new RegExp(names.map(escapeRegExp).join("|"));
  const [post, record, room] = await Promise.all([
    Post.exists({ images: pattern }),
    Record.exists({ images: pattern }),
    ChatRoom.exists({ "messages.data": pattern }),
  ]);
  return Boolean(post || record || room);
};

const deleteImage = async (url) => {
  const [, cloudName, path] = url.match(IMAGE_URL) ?? [];
  if (!path) return;
  if (cloudName !== cloudinary.config().cloud_name) {
    throw new Error("서버에 설정된 Cloudinary 계정의 사진이 아닙니다.");
  }
  const publicId = decodeURIComponent(path);
  if (await isImageUsed([path, publicId, encodeURI(publicId)])) return;

  const { result } = await cloudinary.uploader.destroy(publicId, {
    invalidate: true,
  });
  if (result !== "ok") throw new Error(result);
};

const deleteImages = async (urls) => {
  const results = await Promise.allSettled([...new Set(urls)].map(deleteImage));
  results
    .filter(({ status }) => status === "rejected")
    .forEach(({ reason }) => console.error("deleteImages", reason));
};

module.exports = { deleteImages };
