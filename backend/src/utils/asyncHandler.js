// Express 4 does not catch errors thrown inside async functions.
// Wrapping a controller with asyncHandler sends any error to the error handler in app.js.
export function asyncHandler(controller) {
  return (req, res, next) => {
    controller(req, res, next).catch(next);
  };
}
