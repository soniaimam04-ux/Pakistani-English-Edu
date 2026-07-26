import { Router, type IRouter } from "express";
import healthRouter from "./health";
import essayRouter from "./essay";
import scholarshipsRouter from "./scholarships";
import questionsRouter from "./questions";
import vocabularyRouter from "./vocabulary";
import progressRouter from "./progress";

const router: IRouter = Router();

router.use(healthRouter);
router.use(essayRouter);
router.use(scholarshipsRouter);
router.use(questionsRouter);
router.use(vocabularyRouter);
router.use(progressRouter);

export default router;
