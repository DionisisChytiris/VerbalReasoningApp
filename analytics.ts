import * as Analytics from "expo-firebase-analytics";

export const logEvent = async (name: string, params = {}) => {
  try {
    await Analytics.logEvent(name, params);
  } catch (error) {
    console.log("Analytics error:", error);
  }
};

export const logScreenView = async (screenName: string) => {
  try {
    await Analytics.logEvent("screen_view", { screen_name: screenName });
  } catch (error) {
    console.log("Analytics screen error:", error);
  }
};
