import { useBlockProps, RichText, MediaUpload } from "@wordpress/block-editor";
import { Image } from "@10up/block-components/components/image";

export default ({ attributes, setAttributes }) => {
  return (
    <section {...useBlockProps()}>
      <div
        style={{
          width: "100%",
          height: "100%",
          paddingLeft: "140px",
          paddingRight: "140px",
          paddingTop: "64px",
          paddingBottom: "64px",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          gap: "30px",
          display: "inline-flex",
        }}
      >
        <div
          style={{
            width: "788px",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: "32px",
            display: "inline-flex",
          }}
        >
          <div
            style={{
              alignSelf: "stretch",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              display: "flex",
            }}
          >
            <div
              style={{
                alignSelf: "stretch",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                gap: "8px",
                display: "flex",
              }}
            ></div>
            <div
              style={{
                alignSelf: "stretch",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                display: "flex",
              }}
            >
              <RichText
                style={{
                  alignSelf: "stretch",
                  color: "#446539",
                  fontSize: "32px",
                  fontFamily: "Barlow Condensed",
                  fontWeight: "500",
                  lineHeight: "36px",
                  wordWrap: "break-word",
                }}
                tagName="div"
                value={attributes.subtitle}
                onChange={(subtitle) => setAttributes({ subtitle })}
                placeholder="Subtitle"
              ></RichText>
              <RichText
                style={{
                  alignSelf: "stretch",
                  color: "#070808",
                  fontSize: "48px",
                  fontFamily: "Barlow Condensed",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  lineHeight: "56px",
                  wordWrap: "break-word",
                }}
                tagName="div"
                value={attributes.title}
                onChange={(title) => setAttributes({ title })}
                placeholder="Title"
              ></RichText>
            </div>
          </div>
          <div
            style={{
              alignSelf: "stretch",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: "8px",
              display: "flex",
            }}
          >
            <div
              style={{
                alignSelf: "stretch",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                display: "flex",
              }}
            >
              <div
                style={{
                  alignSelf: "stretch",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  alignItems: "flex-start",
                  gap: "8px",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    alignSelf: "stretch",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: "10px",
                    display: "inline-flex",
                  }}
                >
                  <RichText
                    style={{ flex: "1 1 0" }}
                    tagName="div"
                    value={attributes.description}
                    onChange={(description) => setAttributes({ description })}
                    placeholder="Description"
                  ></RichText>
                </div>
              </div>
            </div>
          </div>
          <div
            data-icon-leading="false"
            data-icon-trailing="false"
            data-size="M"
            data-state="Active"
            data-status="Primary"
            data-style="Solid"
            data-text="true"
            style={{
              paddingLeft: "24px",
              paddingRight: "24px",
              paddingTop: "12px",
              paddingBottom: "12px",
              background: "#446539",
              borderRadius: "8px",
              backgroundImage: "url(https://placehold.co/186x48)",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              display: "inline-flex",
            }}
          >
            <RichText
              style={{
                textAlign: "center",
                justifyContent: "center",
                display: "flex",
                flexDirection: "column",
                color: "white",
                fontSize: "20px",
                fontFamily: "Barlow Condensed",
                fontWeight: "700",
                lineHeight: "24px",
                wordWrap: "break-word",
              }}
              tagName="div"
              value={attributes.button_text}
              onChange={(button_text) => setAttributes({ button_text })}
              placeholder="Button text"
            ></RichText>
          </div>
        </div>
        <div
          style={{
            flex: "1 1 0",
            height: "449px",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            display: "flex",
          }}
        >
          <div
            style={{
              width: "317.03px",
              height: "366.27px",
              paddingTop: "24px",
              paddingBottom: "64px",
              paddingLeft: "24px",
              paddingRight: "24px",
              transform: "rotate(5deg)",
              transformOrigin: "top left",
              background: "white",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: "10px",
              display: "flex",
            }}
          >
            <MediaUpload
              style={{ flex: "1 1 0", height: "319.32px" }}
              value={attributes.image1}
              onSelect={(image) => setAttributes({ image1: image.id })}
              render={({ open }) =>
                attributes.image1 ? (
                  <Image
                    style={{ cursor: "pointer", pointerEvents: "all" }}
                    onClick={open}
                    id={attributes.image1}
                    onSelect={(image) => setAttributes({ image1: image.id })}
                  />
                ) : (
                  <img
                    src="https://placehold.co/295x319"
                    style={{ cursor: "pointer", pointerEvents: "all" }}
                    onClick={open}
                  />
                )
              }
            ></MediaUpload>
          </div>
          <div
            style={{
              width: "317.03px",
              height: "366.27px",
              paddingTop: "24px",
              paddingBottom: "64px",
              paddingLeft: "24px",
              paddingRight: "24px",
              transform: "rotate(-15deg)",
              transformOrigin: "top left",
              background: "white",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: "10px",
              display: "flex",
            }}
          >
            <MediaUpload
              style={{ flex: "1 1 0", height: "356.82px" }}
              value={attributes.image2}
              onSelect={(image) => setAttributes({ image2: image.id })}
              render={({ open }) =>
                attributes.image2 ? (
                  <Image
                    style={{ cursor: "pointer", pointerEvents: "all" }}
                    onClick={open}
                    id={attributes.image2}
                    onSelect={(image) => setAttributes({ image2: image.id })}
                  />
                ) : (
                  <img
                    src="https://placehold.co/338x357"
                    style={{ cursor: "pointer", pointerEvents: "all" }}
                    onClick={open}
                  />
                )
              }
            ></MediaUpload>
          </div>
        </div>
      </div>
    </section>
  );
};
