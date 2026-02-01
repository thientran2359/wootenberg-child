import ProcessorBase from "#gutenberg-middleware-processors/ProcessorBase.js";

import InspectorControls from "./InspectorControls.js";
import PanelBody from "./PanelBody.js";
import CheckboxControl from "./CheckboxControl.js";
import RadioControl from "./RadioControl.js";
import SelectControl from "./SelectControl.js";
import TextControl from "./TextControl.js";
import ToggleControl from "./ToggleControl.js";
import RangeControl from "./RangeControl.js";
import ColorPicker from "./ColorPicker.js";

export default class CustomElementInspectorControls extends ProcessorBase {
	get processors() {
		return [
			InspectorControls,
			PanelBody,
			CheckboxControl,
			RadioControl,
			SelectControl,
			TextControl,
			ToggleControl,
			RangeControl,
			ColorPicker,
		];
	}
}
