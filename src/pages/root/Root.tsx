import { Outlet } from "react-router-dom";

function Root() {
  return (
    <div>
      <div>test</div>
      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default Root;
