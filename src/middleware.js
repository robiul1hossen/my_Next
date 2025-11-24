// export { default } from "next-auth/middleware";

// export const config = { matcher: ["/add-product"] };

import { withAuth } from "next-auth/middleware";

export default withAuth({
  // secret, pages, etc optional
});

export const config = {
  matcher: ["/add-product", "/manage-product", "/all-product/:path"],
};
