// Shared schema options applied to every model so that documents coming
// out of MongoDB look exactly like the objects the React app already
// expects (an `id` string field, no `_id` / `__v`). This is what lets the
// existing frontend code (t.id, u.id, b.id, etc.) work unchanged against
// the new Mongo-backed API.
export const idPlugin = (schema) => {
  schema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
      ret.id = ret._id;
      delete ret._id;
    },
  });
  schema.set("toObject", {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
      ret.id = ret._id;
      delete ret._id;
    },
  });
};
