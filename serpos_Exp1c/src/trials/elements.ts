export function drawFrames(
    setsize: number,
    items: string[] = [],
    pre_interval: number = 0,
    word_duration: number = 1000,
    mark_word: boolean = false,
    center: number[],
    width: number,
    font_size: number,
    radius: number,
): any[] {

    let objectList: any[] = [];
    const [centerX, centerY] = center;

    // --- KEY CHANGE: Base Offset for 12 o'clock ---
    // This fixed offset ensures the starting position (i=0) is at 12 o'clock 
    // when shift = 0. (90 degrees = pi/2 radians)
    const twelve_o_clock_offset = Math.PI * 1.5;

    // The angle increment between each frame
    const angleIncrement = (2 * Math.PI) / setsize;

    for (let i = 0; i < setsize; i++) {

        // Calculate the angle for the current frame:
        // 1. Start at the 12 o'clock base position.
        // 2. Add the custom rotation (shift).
        // 3. Add the frame's position around the circle (i * angleIncrement).
        const angle = twelve_o_clock_offset + (i * angleIncrement);

        // Calculate the X position using cosine
        let posX = centerX + radius * Math.cos(angle) * 1.2;

        // Calculate the Y position using sine
        let posY = centerY + radius * Math.sin(angle);

        // ... (rest of the logic remains the same) ...

        let isWordPresent = items[i] !== undefined;

        let line_color = isWordPresent && mark_word ? "#FF0000" : "#000000";
        let line_width = isWordPresent && mark_word ? 5 : 3;

        // --- Rectangle Object (Frame) ---
        var rect_object = {
            obj_type: 'rect',
            width: width,
            height: width,
            line_color: line_color,
            startX: posX,
            startY: posY,
            line_width: line_width,
        }

        objectList.push(rect_object);

        if (isWordPresent) {
            // --- Text Object (Word) ---
            var text_object = {
                obj_type: 'text',
                content: items[i],
                font: `${font_size}px Arial`,
                fill_color: "#000000",
                startX: posX,
                startY: posY,
                show_start_time: pre_interval,
                show_end_time: pre_interval + word_duration,
            }

            objectList.push(text_object);
        }

    };

    return objectList;
}