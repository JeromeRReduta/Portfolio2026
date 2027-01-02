import { Logger, type ILogObj } from "tslog";
import configs from "../configs/configs";

const logger: Logger<ILogObj> = new Logger({ minLevel: configs.logLevel });
export default logger;
