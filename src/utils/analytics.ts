import mixpanel from 'mixpanel-browser';

mixpanel.init(process.env.MIXPANEL_TOKEN!);

export const trackEvent = (eventName: string, properties: object = {}) => {
  mixpanel.track(eventName, properties);
};