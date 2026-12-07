'use strict';

export const handler = async(event) => {
  const request = event.Records[0].cf.request;

  const response = {
    status: '301',
    statusDescription: 'Moved Permanently',
    headers: {
      location: [{
        key: 'Location',
        value: `http://hannahsmithson.org${request.uri}`
      }],
    },
  };

  return response;
};
