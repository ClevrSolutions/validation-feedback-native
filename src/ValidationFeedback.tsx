import { ReactElement, createElement } from "react";
import { View, Text, TextStyle, ViewStyle } from "react-native";

import { Style } from "@mendix/pluggable-widgets-tools";

import { ValidationFeedbackProps } from "../typings/ValidationFeedbackProps";

export interface CustomStyle extends Style {
    container: ViewStyle;
    label: TextStyle;
}

export function ValidationFeedback({ attribute, association }: ValidationFeedbackProps<CustomStyle>): ReactElement {
    let validationFeedbackAttribute;
    let validationFeedbackAssociation;
    // Check whether there is a validation message set for the attribute or association used
    if (attribute && typeof attribute.validation !== "undefined") {
        validationFeedbackAttribute = attribute.validation;
    }
    if (association && typeof association.validation !== "undefined") {
        validationFeedbackAssociation = association.validation;
    }
    if (validationFeedbackAttribute) {
        return (
            <View>
                <Text>{validationFeedbackAttribute}</Text>
            </View>
        );
    }
    if (validationFeedbackAssociation) {
        return (
            <View>
                <Text>{validationFeedbackAssociation}</Text>
            </View>
        );
    }
    return <View />;
}
