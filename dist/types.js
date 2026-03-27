"use strict";
/**
 * 通途平台 API 类型定义
 * TongTu Platform API Type Definitions
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateRangeEnum = exports.FilterTypeEnum = exports.DataTypeEnum = exports.ControlType = void 0;
/**
 * 控件类型枚举
 */
var ControlType;
(function (ControlType) {
    ControlType[ControlType["Text"] = 2] = "Text";
    ControlType[ControlType["Number"] = 6] = "Number";
    ControlType[ControlType["Money"] = 8] = "Money";
    ControlType[ControlType["Attachment"] = 14] = "Attachment";
    ControlType[ControlType["MultiSelect"] = 10] = "MultiSelect";
    ControlType[ControlType["SingleSelect"] = 11] = "SingleSelect";
    ControlType[ControlType["Member"] = 26] = "Member";
    ControlType[ControlType["RelateTable"] = 29] = "RelateTable";
    ControlType[ControlType["RelateField"] = 30] = "RelateField";
    ControlType[ControlType["TextCompose"] = 32] = "TextCompose";
    ControlType[ControlType["AutoNumber"] = 33] = "AutoNumber";
    ControlType[ControlType["SubForm"] = 22] = "SubForm";
    ControlType[ControlType["Summary"] = 37] = "Summary";
    ControlType[ControlType["Time"] = 46] = "Time";
    ControlType[ControlType["Tab"] = 52] = "Tab";
})(ControlType || (exports.ControlType = ControlType = {}));
/**
 * 数据类型枚举
 */
var DataTypeEnum;
(function (DataTypeEnum) {
    DataTypeEnum[DataTypeEnum["Text"] = 1] = "Text";
    DataTypeEnum[DataTypeEnum["Number"] = 2] = "Number";
    DataTypeEnum[DataTypeEnum["Date"] = 3] = "Date";
    DataTypeEnum[DataTypeEnum["Member"] = 4] = "Member";
    DataTypeEnum[DataTypeEnum["Boolean"] = 5] = "Boolean";
    DataTypeEnum[DataTypeEnum["Option"] = 6] = "Option";
    DataTypeEnum[DataTypeEnum["Attachment"] = 7] = "Attachment";
    DataTypeEnum[DataTypeEnum["Relate"] = 8] = "Relate";
})(DataTypeEnum || (exports.DataTypeEnum = DataTypeEnum = {}));
/**
 * 筛选类型枚举
 */
var FilterTypeEnum;
(function (FilterTypeEnum) {
    FilterTypeEnum[FilterTypeEnum["Contains"] = 1] = "Contains";
    FilterTypeEnum[FilterTypeEnum["NotContains"] = 2] = "NotContains";
    FilterTypeEnum[FilterTypeEnum["Equal"] = 3] = "Equal";
    FilterTypeEnum[FilterTypeEnum["NotEqual"] = 4] = "NotEqual";
    FilterTypeEnum[FilterTypeEnum["StartWith"] = 5] = "StartWith";
    FilterTypeEnum[FilterTypeEnum["EndWith"] = 6] = "EndWith";
    FilterTypeEnum[FilterTypeEnum["Greater"] = 7] = "Greater";
    FilterTypeEnum[FilterTypeEnum["Less"] = 8] = "Less";
    FilterTypeEnum[FilterTypeEnum["GreaterEqual"] = 9] = "GreaterEqual";
    FilterTypeEnum[FilterTypeEnum["LessEqual"] = 10] = "LessEqual";
    FilterTypeEnum[FilterTypeEnum["IsNull"] = 11] = "IsNull";
    FilterTypeEnum[FilterTypeEnum["IsNotNull"] = 12] = "IsNotNull";
    FilterTypeEnum[FilterTypeEnum["Between"] = 13] = "Between";
    FilterTypeEnum[FilterTypeEnum["In"] = 14] = "In";
    FilterTypeEnum[FilterTypeEnum["NotIn"] = 15] = "NotIn";
})(FilterTypeEnum || (exports.FilterTypeEnum = FilterTypeEnum = {}));
/**
 * 日期范围枚举
 */
var DateRangeEnum;
(function (DateRangeEnum) {
    DateRangeEnum[DateRangeEnum["Today"] = 1] = "Today";
    DateRangeEnum[DateRangeEnum["Yesterday"] = 2] = "Yesterday";
    DateRangeEnum[DateRangeEnum["Tomorrow"] = 3] = "Tomorrow";
    DateRangeEnum[DateRangeEnum["ThisWeek"] = 4] = "ThisWeek";
    DateRangeEnum[DateRangeEnum["LastWeek"] = 5] = "LastWeek";
    DateRangeEnum[DateRangeEnum["NextWeek"] = 6] = "NextWeek";
    DateRangeEnum[DateRangeEnum["ThisMonth"] = 7] = "ThisMonth";
    DateRangeEnum[DateRangeEnum["LastMonth"] = 8] = "LastMonth";
    DateRangeEnum[DateRangeEnum["NextMonth"] = 9] = "NextMonth";
    DateRangeEnum[DateRangeEnum["ThisQuarter"] = 10] = "ThisQuarter";
    DateRangeEnum[DateRangeEnum["LastQuarter"] = 11] = "LastQuarter";
    DateRangeEnum[DateRangeEnum["NextQuarter"] = 12] = "NextQuarter";
    DateRangeEnum[DateRangeEnum["ThisYear"] = 13] = "ThisYear";
    DateRangeEnum[DateRangeEnum["LastYear"] = 14] = "LastYear";
    DateRangeEnum[DateRangeEnum["NextYear"] = 15] = "NextYear";
    DateRangeEnum[DateRangeEnum["Custom"] = 16] = "Custom";
})(DateRangeEnum || (exports.DateRangeEnum = DateRangeEnum = {}));
//# sourceMappingURL=types.js.map