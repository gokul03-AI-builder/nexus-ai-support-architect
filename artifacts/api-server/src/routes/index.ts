import { Router, type IRouter } from "express";
import healthRouter from "./health";
import analyzeRouter from "./analyze";
import agentsRouter from "./agents";

const router: IRouter = Router();

router.use(healthRouter);
router.use(analyzeRouter);
router.use(agentsRouter);

export default router;
