
export function drawFrames(
    setsize: number,
    words: string[] = [],
    pre_interval: number = 0,
    word_duration: number = 1000,
    mark_word: boolean = false,
    center: number[],
    width: number,
    font_size: number): any[] {

    let objectList: any[] = [];
    

    for (let i = 0; i < setsize; i++) {
        
        let posX = center[0] - ((setsize - 1) / 2) * (width * 1.2) + i * (width * 1.2);

        let isWordPresent = words[i] !== undefined;

        let line_color = isWordPresent && mark_word ? "#FF0000" : "#000000";
        let line_width = isWordPresent && mark_word ? 5 : 3;

        var rect_object = {
            obj_type: 'rect', // means a rectangle
            width: width,
            height: width,
            line_color: line_color,
            startX: posX,
            startY: center[1],
            line_width: line_width,
        }

        objectList.push(rect_object);

        if (isWordPresent) {
            var text_object = {
                obj_type: 'text', // means a text
                content: words[i],
                font: `${font_size}px Arial`,
                fill_color: "#000000",
                startX: posX,
                startY: center[1],
                show_start_time: pre_interval,
                show_end_time: pre_interval + word_duration,
            }


            objectList.push(text_object);
        }
        
    };

    return objectList;
}