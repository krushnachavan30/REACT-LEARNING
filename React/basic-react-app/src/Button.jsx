export default function Button() {
  function sayHello() {
    console.log("double clickd");
  }
  function sayBy(){
    console.log("by!");
  }
  return (
    <>
      <button onDoubleClick={sayHello}>click me</button>
      <p onMouseOver={sayBy}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate,
        odit! Mollitia laudantium illum fugiat provident ducimus, velit nesciunt
        consectetur officia. Eum impedit libero, quos placeat quaerat et ab
        natus non.
      </p>
    </>
  );
}
