let sierpinskiPoints = [];

function midPoint(p1, p2) {
    return [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
}

function divideTriangle(a, b, c, depth) {
    if (depth === 0) {
        sierpinskiPoints.push(a[0], a[1], b[0], b[1], c[0], c[1]);
        return;
    }
    let mAB = midPoint(a, b);
    let mBC = midPoint(b, c);
    let mCA = midPoint(c, a);
    divideTriangle(a, mAB, mCA, depth - 1);
    divideTriangle(mAB, b, mBC, depth - 1);
    divideTriangle(mCA, mBC, c, depth - 1);
}

function divideCarpet(x, y, size, depth) {
    if (depth === 0) {
        let half = size / 2;
        let p1 = [x - half, y + half];
        let p2 = [x - half, y - half];
        let p3 = [x + half, y - half];
        let p4 = [x + half, y + half];
        sierpinskiPoints.push(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        sierpinskiPoints.push(p1[0], p1[1], p3[0], p3[1], p4[0], p4[1]);
        return;
    }
    let newSize = size / 3;
    let offsets = [[-1, 1], [0, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [0, -1], [1, -1]];
    for (let i = 0; i < offsets.length; i++) {
        divideCarpet(x + offsets[i][0] * newSize, y + offsets[i][1] * newSize, newSize, depth - 1);
    }
}

function drawSierpinski() {
    const type = document.getElementById("variantSelect").value;
    let depth = parseInt(document.getElementById("depthInput").value);
    sierpinskiPoints = [];

    if (type === "type1") {
        if (depth > 8) depth = 8;
        divideTriangle([0.0, 0.8], [-0.8, -0.6], [0.8, -0.6], depth);
    } else {
        if (depth > 6) depth = 6;
        divideCarpet(0, 0, 1.2, depth);
    }

    gl.clearColor(1.0, 1.0, 1.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sierpinskiPoints), gl.STATIC_DRAW);
    
    const posLoc = gl.getAttribLocation(shaderProgram, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const offLoc = gl.getUniformLocation(shaderProgram, "u_offset");
    gl.uniform2f(offLoc, parseFloat(document.getElementById("offsetX").value), parseFloat(document.getElementById("offsetY").value));
    
    const zoomLoc = gl.getUniformLocation(shaderProgram, "u_zoom");
    gl.uniform1f(zoomLoc, parseFloat(document.getElementById("zoomInput").value));

    const aspectLoc = gl.getUniformLocation(shaderProgram, "u_aspect");
    gl.uniform1f(aspectLoc, gl.canvas.width / gl.canvas.height);

    const colorHex = document.getElementById("colorPicker").value;
    const r = parseInt(colorHex.slice(1, 3), 16) / 255;
    const g = parseInt(colorHex.slice(3, 5), 16) / 255;
    const b = parseInt(colorHex.slice(5, 7), 16) / 255;
    const colorLoc = gl.getUniformLocation(shaderProgram, "u_color");
    gl.uniform4f(colorLoc, r, g, b, 1.0);

    gl.drawArrays(gl.TRIANGLES, 0, sierpinskiPoints.length / 2);
}