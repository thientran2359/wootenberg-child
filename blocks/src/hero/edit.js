import { useBlockProps, BlockControls } from "@wordpress/block-editor";
import {
  ToolbarGroup,
  ToolbarButton,
  ToolbarDropdownMenu,
} from "@wordpress/components";
import {
  arrowUp,
  arrowRight,
  arrowDown,
  arrowLeft,
  styles,
  more,
} from "@wordpress/icons";

export default ({ attributes, setAttributes }) => {
  return (
    <section {...useBlockProps()}>
      <BlockControls>
        <ToolbarGroup>
          <ToolbarButton
            icon={styles}
            isActive={attributes.darkMode}
            onClick={() => setAttributes({ darkMode: !attributes.darkMode })}
          ></ToolbarButton>
          <ToolbarDropdownMenu
            icon={more}
            label="Select a direction"
            controls={[
              {
                title: "Up",
                icon: arrowUp,
                isActive: attributes.direction === "up",
                onClick: () => setAttributes({ direction: "up" }),
              },
              {
                title: "Right",
                icon: arrowRight,
                isActive: attributes.direction === "right",
                onClick: () => setAttributes({ direction: "right" }),
              },
              {
                title: "Down",
                icon: arrowDown,
                isActive: attributes.direction === "down",
                onClick: () => setAttributes({ direction: "down" }),
              },
              {
                title: "Left",
                icon: arrowLeft,
                isActive: attributes.direction === "left",
                onClick: () => setAttributes({ direction: "left" }),
              },
            ]}
          ></ToolbarDropdownMenu>
        </ToolbarGroup>
      </BlockControls>
    </section>
  );
};
