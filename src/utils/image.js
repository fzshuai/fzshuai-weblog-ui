import defaultAvatar from "../assets/images/default/avatar.png";
import defaultPhoto from "../assets/images/default/photo.jpg";
import homeCover from "../assets/images/home-cover.jpg";

const defaultImages = {
  avatar: defaultAvatar,
  cover: homeCover,
  photo: defaultPhoto
};

export default function defaultImage(value, type = "photo") {
  return value || defaultImages[type] || defaultImages.photo;
}
