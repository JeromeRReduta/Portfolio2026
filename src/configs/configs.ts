const configs = {
    logLevel: Number.parseInt(import.meta.env.VITE_LOG_LEVEL),
};
if (isNaN(configs.logLevel)) {
    throw Error("Error - dev has messed up configs, making this code unusable");
}
export default configs;
