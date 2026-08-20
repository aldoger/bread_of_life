import { createClient } from "contentful";

const spaceId = process.env.SPACE_ID as string;
const accessToken = process.env.ACCESS_TOKEN as string;

const client = createClient({
            space: spaceId,
            accessToken: accessToken,
        });

export default client;