// const corsOptions = {
//   origin: function (origin, callback) {
//    const allowedOrigins = [
//   process.env.CORS_ORIGIN,
//   "http://localhost:5173",
//   "http://localhost:3000",
//   "http://127.0.0.1:5173",
//   "https://video-mate-wine.vercel.app" 
// ].filter(Boolean);

//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error("Not allowed by CORS"));
//     }
//   },
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//   allowedHeaders: [
//     "Content-Type",
//     "Authorization",
//     "X-Requested-With",
//     "Accept",
//     "Origin",
//   ],
//   exposedHeaders: ["X-Total-Count", "X-Page"],
//   optionsSuccessStatus: 200,
//   maxAge: 86400,
// };

// export default corsOptions;

const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      process.env.CORS_ORIGIN,
      "http://localhost:5173",
      "http://localhost:3000",
      "http://127.0.0.1:5173",
      "https://video-mate-wine.vercel.app",
    ].filter(Boolean);

    const isVercelPreview =
      origin && /^https:\/\/video-mate-[a-z0-9-]+\.vercel\.app$/.test(origin);

    if (!origin || allowedOrigins.includes(origin) || isVercelPreview) {
      callback(null, true);
    } else {
      console.log("Blocked origin:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept",
    "Origin",
  ],
  exposedHeaders: ["X-Total-Count", "X-Page"],
  optionsSuccessStatus: 200,
  maxAge: 86400,
};

export default corsOptions;