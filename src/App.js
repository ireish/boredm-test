import "./styles.css";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { MyDoc } from "./components/PDFDocument";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <PDFDownloadLink document={<MyDoc />} fileName="Result.pdf">
        {({ loading }) => (loading ? "Preparing your PDF…" : "Download PDF")}
      </PDFDownloadLink>
    </div>
  );
}



