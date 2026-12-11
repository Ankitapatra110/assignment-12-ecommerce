
export const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching Action:", action.type);

  const result = next(action);

  console.log("Updated Redux State:", store.getState());

  return result;
};
