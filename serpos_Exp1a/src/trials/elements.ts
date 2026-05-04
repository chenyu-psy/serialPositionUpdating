
export function drawFrames(
    setsize: number,
    words: string[] = [],
    word_duration: number = 1000,
    center: number[],
    width: number,
    font_size: number): any[] {

    let objectList: any[] = [];
    

    for (let i = 0; i < setsize; i++) {
        
        let posX = center[0] - ((setsize - 1) / 2) * (width * 1.2) + i * (width * 1.2);

        var rect_object = {
            obj_type: 'rect', // means a rectangle
            width: width,
            height: width,
            line_color: "#000000",
            startX: posX,
            startY: center[1],
            line_width: 3,
        }

        objectList.push(rect_object);

        if (words[i] !== undefined) {
            var text_object = {
                obj_type: 'text', // means a text
                content: words[i],
                font: `${font_size}px Arial`,
                fill_color: "#000000",
                startX: posX,
                startY: center[1],
                show_end_time: word_duration,
            }


            objectList.push(text_object);
        }
        
    };

    return objectList;
}