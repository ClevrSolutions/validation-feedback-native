/**
 * This file was generated from ValidationFeedback.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { EditableValue, ListValue, ReferenceValue, ReferenceSetValue } from "mendix";
import { Big } from "big.js";

export interface ValidationFeedbackProps<Style> {
    name: string;
    style: Style[];
    attribute?: EditableValue<Big | any | boolean | Date | string>;
    association?: ReferenceValue | ReferenceSetValue;
    objectsDatasource?: ListValue;
}

export interface ValidationFeedbackPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    attribute: string;
    association: string;
    objectsDatasource: {} | { caption: string } | { type: string } | null;
}
