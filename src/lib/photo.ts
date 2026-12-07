/** A Wikimedia Commons photo as the data pipeline publishes it: free licence, credited per image. */
export interface Photo {
  src: string;
  width: number | null;
  height: number | null;
  page: string;
  credit: string;
  licence: string;
  licenceUrl: string | null;
}
