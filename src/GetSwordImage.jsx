const swordImages = import.meta.glob("/src/assets/Sword*.png", {
  eager: true,
});
/**
@param {number} id
@returns {string | undefined}
*/
const GetSwordImage = (id) => {
  const pathKey = `/src/assets/Sword${id}.png`;
  const imageObject = swordImages[pathKey];
  return imageObject ? imageObject.default : undefined;
};

export default GetSwordImage;
