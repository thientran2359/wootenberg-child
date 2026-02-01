<?php

$image1_id = $attributes['image1'] ?? '';
$image1 = $image1_id ? wp_get_attachment_image_src($image1_id, 'full') : [''];
$image1_src = $image1[0] ?? '';
$image1_srcset = $image1_id ? wp_get_attachment_image_srcset($image1_id, 'full') : '';
$image1_sizes = $image1_id ? wp_get_attachment_image_sizes($image1_id, 'full') : '';
$image1_alt = $image1_id ? get_post_meta($image1_id, '_wp_attachment_image_alt', true) : '';

$image2_id = $attributes['image2'] ?? '';
$image2 = $image2_id ? wp_get_attachment_image_src($image2_id, 'full') : [''];
$image2_src = $image2[0] ?? '';
$image2_srcset = $image2_id ? wp_get_attachment_image_srcset($image2_id, 'full') : '';
$image2_sizes = $image2_id ? wp_get_attachment_image_sizes($image2_id, 'full') : '';
$image2_alt = $image2_id ? get_post_meta($image2_id, '_wp_attachment_image_alt', true) : '';

?>

<section <?php echo get_block_wrapper_attributes(); ?>>
<div style="width: 100%; height: 100%; padding-left: 140px; padding-right: 140px; padding-top: 64px; padding-bottom: 64px; justify-content: flex-start; align-items: flex-start; gap: 30px; display: inline-flex">
	<div style="width: 788px; flex-direction: column; justify-content: flex-start; align-items: flex-start; gap: 32px; display: inline-flex">
		<div style="align-self: stretch; flex-direction: column; justify-content: flex-start; align-items: flex-start; display: flex">
			<div style="align-self: stretch; flex-direction: column; justify-content: flex-start; align-items: flex-start; gap: 8px; display: flex"></div>
			<div style="align-self: stretch; flex-direction: column; justify-content: center; align-items: center; gap: 10px; display: flex">
				<div style="align-self: stretch; color: #446539; font-size: 32px; font-family: Barlow Condensed; font-weight: 500; line-height: 36px; word-wrap: break-word"><?php echo wp_kses_post($attributes['subtitle'] ?? ''); ?></div>
				<div style="align-self: stretch; color: #070808; font-size: 48px; font-family: Barlow Condensed; font-weight: 700; text-transform: uppercase; line-height: 56px; word-wrap: break-word"><?php echo wp_kses_post($attributes['title'] ?? ''); ?></div>
			</div>
		</div>
		<div style="align-self: stretch; flex-direction: column; justify-content: flex-start; align-items: flex-start; gap: 8px; display: flex">
			<div style="align-self: stretch; flex-direction: column; justify-content: flex-start; align-items: flex-start; display: flex">
				<div style="align-self: stretch; flex-direction: column; justify-content: flex-start; align-items: flex-start; gap: 8px; display: flex">
					<div style="align-self: stretch; justify-content: flex-start; align-items: center; gap: 10px; display: inline-flex">
						<div style="flex: 1 1 0"><?php echo wp_kses_post($attributes['description'] ?? ''); ?></div>
					</div>
				</div>
			</div>
		</div>
		<div data-icon-leading="false" data-icon-trailing="false" data-size="M" data-state="Active" data-status="Primary" data-style="Solid" data-text="true" style="padding-left: 24px; padding-right: 24px; padding-top: 12px; padding-bottom: 12px; background: #446539; border-radius: 8px; background-image: url(https://placehold.co/186x48); justify-content: center; align-items: center; gap: 12px; display: inline-flex">
			<div style="text-align: center; justify-content: center; display: flex; flex-direction: column; color: white; font-size: 20px; font-family: Barlow Condensed; font-weight: 700; line-height: 24px; word-wrap: break-word"><?php echo wp_kses_post($attributes['button_text'] ?? ''); ?></div>
		</div>
	</div>
	<div style="flex: 1 1 0; height: 449px; justify-content: flex-end; align-items: flex-end; display: flex">
		<div style="width: 317.03px; height: 366.27px; padding-top: 24px; padding-bottom: 64px; padding-left: 24px; padding-right: 24px; transform: rotate(5deg); transform-origin: top left; background: white; justify-content: flex-start; align-items: center; gap: 10px; display: flex">
			<img style="flex: 1 1 0; height: 319.32px" src="<?php echo empty($image1_src) ? 'https://placehold.co/295x319' : esc_url($image1_src); ?>" srcset="<?php echo esc_attr($image1_srcset); ?>" sizes="<?php echo esc_attr($image1_sizes); ?>" alt="<?php echo esc_attr($image1_alt); ?>" />
		</div>
		<div style="width: 317.03px; height: 366.27px; padding-top: 24px; padding-bottom: 64px; padding-left: 24px; padding-right: 24px; transform: rotate(-15deg); transform-origin: top left; background: white; justify-content: flex-start; align-items: center; gap: 10px; display: flex">
			<img style="flex: 1 1 0; height: 356.82px" src="<?php echo empty($image2_src) ? 'https://placehold.co/338x357' : esc_url($image2_src); ?>" srcset="<?php echo esc_attr($image2_srcset); ?>" sizes="<?php echo esc_attr($image2_sizes); ?>" alt="<?php echo esc_attr($image2_alt); ?>" />
		</div>
	</div>
</div>
</section>
