import { Fragment, useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import GlancePanel from "./GlancePanel";
import { INK, LINE, NAVY, fmt } from "./glanceData";

const num = { fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };

// a figure the backend could not count (or has no public / private split) shows as "—"
const cell = (n) => (n === null || n === undefined ? "—" : fmt(n));
const totalOf = (row) => row.total ?? null;

const KeyIndicatorsTable = ({ groups, loading }) => {
  const [open, setOpen] = useState({});
  const toggle = (name) => setOpen((o) => ({ ...o, [name]: !o[name] }));

  // serial numbers run across all groups (1, 2, 3 ...)
  const serial = useMemo(
    () =>
      new Map(groups.flatMap((g) => g.rows).map((row, i) => [row.name, i + 1])),
    [groups],
  );

  return (
    <GlancePanel
      icon={<TableChartOutlinedIcon />}
      title="Key TVET indicators"
      subtitle="Cumulative figures by provider type"
    >
      <TableContainer
        sx={{ borderRadius: 1.5, overflow: "hidden", height: "100%" }}
      >
        <Table
          size="small"
          sx={{
            // rows share any extra height so the card lines up with the side column
            height: "100%",
            borderCollapse: "collapse",
            "& th, & td": { border: `1px solid ${LINE}`, px: 1.25 },
            "& th": {
              bgcolor: NAVY,
              color: "#fff",
              fontSize: "0.74rem",
              fontWeight: 700,
              letterSpacing: 0.3,
              py: 0.6,
              borderColor: NAVY,
            },
            "& td": {
              fontSize: "0.8rem",
              color: INK,
              py: 0.3,
              lineHeight: 1.35,
            },
            "& tbody tr:nth-of-type(even) td": { bgcolor: "#fafcff" },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell align="center" sx={{ width: 48 }}>
                #
              </TableCell>
              <TableCell>Indicator</TableCell>
              <TableCell align="right" sx={{ width: 90 }}>
                Public
              </TableCell>
              <TableCell align="right" sx={{ width: 90 }}>
                Private
              </TableCell>
              <TableCell align="right" sx={{ width: 90 }}>
                Total
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: "24px !important" }}
                >
                  <CircularProgress size={22} />
                </TableCell>
              </TableRow>
            )}
            {!loading && groups.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ color: "text.secondary" }}
                >
                  Indicators are not available right now.
                </TableCell>
              </TableRow>
            )}
            {groups.map((group) => (
              <Fragment key={group.title}>
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{
                      bgcolor: "#eaf1fb !important",
                      fontWeight: 700,
                      fontSize: "0.74rem !important",
                      color: `${NAVY} !important`,
                      letterSpacing: 0.3,
                      py: "3px !important",
                    }}
                  >
                    {group.title}
                  </TableCell>
                </TableRow>
                {group.rows.map((row) => {
                  const expandable = Boolean(row.subItems?.length);
                  const isOpen = !!open[row.name];
                  return (
                    <Fragment key={row.name}>
                      <TableRow hover>
                        <TableCell
                          align="center"
                          sx={{ color: "text.secondary", ...num }}
                        >
                          {serial.get(row.name)}
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5,
                            }}
                          >
                            {row.name}
                            {expandable && (
                              <IconButton
                                size="small"
                                onClick={() => toggle(row.name)}
                                aria-expanded={isOpen}
                                aria-label={`${isOpen ? "Hide" : "Show"} breakdown for ${row.name}`}
                                sx={{
                                  p: 0.25,
                                  ml: 0.25,
                                  color: "text.secondary",
                                }}
                              >
                                {isOpen ? (
                                  <RemoveIcon sx={{ fontSize: 16 }} />
                                ) : (
                                  <AddIcon sx={{ fontSize: 16 }} />
                                )}
                              </IconButton>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell align="right" sx={num}>
                          {cell(row.pub)}
                        </TableCell>
                        <TableCell align="right" sx={num}>
                          {cell(row.pvt)}
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ ...num, fontWeight: 700 }}
                        >
                          {cell(totalOf(row))}
                        </TableCell>
                      </TableRow>
                      {expandable &&
                        isOpen &&
                        row.subItems.map((sub, si) => (
                          <TableRow
                            key={sub.name}
                            sx={{
                              "& td": {
                                color: "text.secondary",
                                fontSize: "0.8rem",
                              },
                            }}
                          >
                            <TableCell align="center" sx={num}>
                              {serial.get(row.name)}.{si + 1}
                            </TableCell>
                            <TableCell sx={{ pl: "28px !important" }}>
                              {sub.name}
                            </TableCell>
                            <TableCell align="right" sx={num}>
                              {cell(sub.pub)}
                            </TableCell>
                            <TableCell align="right" sx={num}>
                              {cell(sub.pvt)}
                            </TableCell>
                            <TableCell align="right" sx={num}>
                              {cell(totalOf(sub))}
                            </TableCell>
                          </TableRow>
                        ))}
                    </Fragment>
                  );
                })}
              </Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </GlancePanel>
  );
};

KeyIndicatorsTable.propTypes = {
  groups: PropTypes.arrayOf(PropTypes.object).isRequired,
  loading: PropTypes.bool,
};

export default KeyIndicatorsTable;
