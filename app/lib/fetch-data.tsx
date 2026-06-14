import axios from "axios";

export async function getData() {
  try {
    // grab books and parse
    let response = await axios.get("https://the-one-api.dev/v2/book");
    const book = response.data.docs[0];

    // grab chapters from first one
    response = await axios.get(
      `https://the-one-api.dev/v2/book/${book._id}/chapter`,
    );
    return response.data.docs;
  } catch (exception) {
    console.log(exception);
  }
}
