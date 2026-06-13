import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import propertiesRouter from "./properties";
import tenantsRouter from "./tenants";
import receiptsRouter from "./receipts";
import paymentsRouter from "./payments";
import maintenanceRouter from "./maintenance";
import messagesRouter from "./messages";
import applicationsRouter from "./applications";
import listingsRouter from "./listings";
import leasesRouter from "./leases";
import reportsRouter from "./reports";
import usersRouter from "./users";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(dashboardRouter);
router.use(propertiesRouter);
router.use(tenantsRouter);
router.use(receiptsRouter);
router.use(paymentsRouter);
router.use(maintenanceRouter);
router.use(messagesRouter);
router.use(applicationsRouter);
router.use(listingsRouter);
router.use(leasesRouter);
router.use(reportsRouter);
router.use("/users", usersRouter);

export default router;
