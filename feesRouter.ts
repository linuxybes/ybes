import { Router, Request, Response } from "express";
import "dotenv/config";

import { fetch_fees as FetchFees } from "./course_classes";

interface FeesQuery {
  std_id?: string;
}

const router = Router();

router.get(
  "/fetch_Last_bill",
  async (req: Request<unknown, unknown, unknown, FeesQuery>, res: Response) => {
    const { std_id } = req.query;
    const classFees = new FetchFees(std_id);

    try {
      const lastFees = await classFees.last_fees();
      console.log(`Last Fees:- For the ID:-${std_id}:-${lastFees}`);

      res.status(200).json({
        last_fees: lastFees,
      });
    } catch (err) {
      console.error(`Error in fetch fees for id=${std_id} ${err}`);
      res.status(500).json({ err: "Error in fetch fees" });
    } finally {
      await classFees.close_connection();
    }
  },
);

router.get(
  "/fetch_Full_Bill",
  async (req: Request<unknown, unknown, unknown, FeesQuery>, res: Response) => {
    const { std_id } = req.query;
    const classFees = new FetchFees(std_id);

    try {
      const fullFees = await classFees.full_fees();
      console.log(`full Fees:- For the ID:-${std_id}:-${fullFees}`);

      res.status(200).json({
        full_fees: fullFees,
      });
    } catch (err) {
      console.error(
        `Error in fetch fees(in full bill router) for id=${std_id} ${err}`,
      );
      res.status(500).json({ err: "Error in fetch fees" });
    } finally {
      await classFees.close_connection();
    }
  },
);

export default router;
