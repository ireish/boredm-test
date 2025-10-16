import { Document, Page, View, Text } from "@react-pdf/renderer";
import { pdfStyles } from "../pdfStyles";
import { DrillMark, WaterSymbol } from "./SvgComponents";
import { documentData } from "../data/documentData";

export const MyDoc = () => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      {/* ================= HEADER ================= */}
      <View style={pdfStyles.header}>
        <View style={pdfStyles.headerCellLeft}>
          <View style={pdfStyles.headerLogoRow}>
            <DrillMark />
            <Text style={pdfStyles.brandText}>
              BORE<Text style={pdfStyles.gray}>DM</Text>
            </Text>
          </View>
        </View>

        <View style={pdfStyles.headerCellCenter}>
          <Text style={pdfStyles.titleTop}>{documentData.header.title}</Text>
          <Text style={pdfStyles.subtitleMid}>{documentData.header.subtitle}</Text>
        </View>

        <View style={pdfStyles.headerCellRight}>
          <Text style={pdfStyles.idText}>{documentData.header.id}</Text>
          <Text style={pdfStyles.pageText}>{documentData.header.page}</Text>
        </View>
      </View>

      {/* ======= TOP BLOCK: rows 1–4 ======= */}
      <View style={pdfStyles.contentTop}>
        {/* Column 1 (rows 1–4) */}
        <View style={pdfStyles.leftCol}>
          {documentData.leftColumn.map((item, index) => {
            const isLast = index === documentData.leftColumn.length - 1;
            const rowStyle = isLast ? pdfStyles.leftRowLast : pdfStyles.leftRow;
            
            return (
              <View key={index} style={rowStyle}>
                {item.hasSymbol ? (
                  <View style={{ flexDirection: "row", alignItems: "center", width: 80 }}>
                    <WaterSymbol />
                    <Text style={{ fontSize: 9, textAlign: "left", marginLeft: 9 }}>{item.label}:</Text>
                  </View>
                ) : (
                  <Text style={pdfStyles.rowLabel}>{item.label}:</Text>
                )}
                <Text style={pdfStyles.rowValue}>{item.value}</Text>
              </View>
            );
          })}
        </View>

        {/* Column 2 (rows 1–4) */}
        <View style={pdfStyles.midCol}>
          {documentData.middleColumn.map((item, index) => {
            const isLast = index === documentData.middleColumn.length - 1;
            const rowStyle = isLast ? pdfStyles.midRowLast : pdfStyles.midRow;
            
            return (
              <View key={index} style={rowStyle}>
                <Text style={pdfStyles.rowLabel}>{item.label}:</Text>
                <Text style={pdfStyles.rowValue}>{item.value}</Text>
              </View>
            );
          })}
        </View>

        {/* Column 3: Remarks (spans rows 1–4) */}
        <View style={pdfStyles.remarksCol}>
          <View style={pdfStyles.remarksHeader}>
            <Text style={pdfStyles.labelStrong}>{documentData.remarks.label}:</Text>
          </View>
          <View style={pdfStyles.remarksBox}>
            <Text style={pdfStyles.text}>{documentData.remarks.value}</Text>
          </View>
        </View>
      </View>

      {/* ======= BOTTOM ROW (row 5): left = col1; right = col2+col3 ======= */}
      <View style={pdfStyles.bottomRowWrap}>
        <View style={pdfStyles.leftBottomCell}>
          <Text style={pdfStyles.bottomLabel}>{documentData.bottomRow.left.label}:</Text>
          <Text style={pdfStyles.bottomValue}>{documentData.bottomRow.left.value}</Text>
        </View>
        <View style={pdfStyles.rightBottomCell}>
          <Text style={pdfStyles.rightBottomLabel}>{documentData.bottomRow.right.label}:</Text>
          <Text style={pdfStyles.rightBottomValue}>{documentData.bottomRow.right.value}</Text>
        </View>
      </View>
    </Page>
  </Document>
);
