import { StyleSheet } from "@react-pdf/renderer";

export const pdfStyles = StyleSheet.create({
  page: { padding: 30, backgroundColor: "#ffffff" },

  /* ================= HEADER ================= */
  header: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#000",
    minHeight: 80,                 // a bit smaller in height
  },
  headerCellLeft: {
    width: "25%",                  // a bit wider
    borderRightWidth: 1,
    borderColor: "#000",
    padding: 10,
    justifyContent: "center",
  },
  headerLogoRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-evenly", flex: 1 },
  brandText: { fontSize: 18, fontWeight: 800 },
  gray: { color: "#8c8c8c" },

  headerCellCenter: {
    flex: 1,
    borderRightWidth: 1,
    borderColor: "#000",
    paddingHorizontal: 8,
    position: "relative",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  titleTop: {
    fontSize: 14,
    fontWeight: 700,
    marginTop: 6,                  // top-aligned
    textAlign: "center",
  },
  subtitleMid: {
    position: "absolute",
    top: "50%",                    // centered vertically in the cell
    left: 0,
    fontWeight: 600,
    right: 0,
    textAlign: "center",
    fontSize: 11,
  },

  headerCellRight: {
    width: "17%",                  // a bit wider
    padding: 8,
    justifyContent: "space-between",
    alignItems: "center",
  },
  idText: { fontSize: 14, fontWeight: 700 },
  pageText: { fontSize: 8, fontWeight: 200 },

  /* ================= MAIN GRID (rows 1–4) ================= */
  contentTop: {
    flexDirection: "row",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#000",
  },

  /* Column 1: 4 rows here (row 5 handled below) */
  leftCol: { width: "33.33%", borderRightWidth: 1, borderColor: "#000" },
  leftRow: {
    minHeight: 18,                 // reduced row height by 30%
    paddingVertical: 3,
    paddingLeft: 3,
    paddingRight: 6,
    borderBottomWidth: 1,
    borderColor: "#000",
    flexDirection: "row",
    alignItems: "center",
  },
  leftRowLast: {
    minHeight: 18,                 // reduced row height by 30%
    paddingVertical: 3,
    paddingLeft: 3,
    paddingRight: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  rowLabel: { 
    fontSize: 9,
    textAlign: "left",
    width: 80,
  },
  rowValue: { 
    fontSize: 9,
    textAlign: "left",
    flex: 1,
  },

  /* Column 2: 4 equal rows with inline label/value */
  midCol: { width: "33.33%", borderRightWidth: 1, borderColor: "#000" },
  midRow: {
    minHeight: 18,
    paddingVertical: 3,
    paddingLeft: 3,
    paddingRight: 6,
    borderBottomWidth: 1,
    borderColor: "#000",
    flexDirection: "row",
    alignItems: "center",
  },
  midRowLast: {
    minHeight: 18,
    paddingVertical: 3,
    paddingLeft: 3,
    paddingRight: 6,
    flexDirection: "row",
    alignItems: "center",
  },

  /* Column 3: Remarks spanning first 4 rows */
  remarksCol: { width: "33.34%", padding: 6, justifyContent: "flex-start" },
  remarksHeader: {
    paddingBottom: 2,
    marginBottom: 2,
  },
  remarksBox: { },

  /* ================= BOTTOM ROW (row 5) ================= */
  bottomRowWrap: {
    flexDirection: "row",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#000",
  },
  leftBottomCell: {
    width: "33.33%",
    borderRightWidth: 1,
    borderColor: "#000",
    minHeight: 18,
    paddingVertical: 3,
    paddingLeft: 3,
    paddingRight: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  rightBottomCell: {
    width: "66.67%",                  // spans Column 2 + Column 3
    minHeight: 18,
    paddingVertical: 3,
    paddingLeft: 3,
    paddingRight: 6,
    flexDirection: "row",
    alignItems: "center",
  },

  labelStrong: { fontSize: 9 },
  text: { fontSize: 11 },
  bottomLabel: { 
    fontSize: 9,
    textAlign: "left",
    width: 80,
  },
  bottomValue: { 
    fontSize: 9,
    textAlign: "left",
    flex: 1,
  },
  rightBottomLabel: { 
    fontSize: 9,
    textAlign: "left",
    width: 80,
  },
  rightBottomValue: { 
    fontSize: 9,
    textAlign: "left",
    flex: 1,
  },
});
