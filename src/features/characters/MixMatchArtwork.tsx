
type MixMatchArtworkProps = {
    top: string;
    topColor: string;
    bottom: string;
    bottomColor: string;
    outerwear: string;
    outerwearColor: string;
};

export default function MixMatchArtwork({
    top,
    topColor,
    bottom,
    bottomColor,
    outerwear,
    outerwearColor,
}: MixMatchArtworkProps) {
    return (
        <g>
            {/* BOTTOM CLOTHING */}
            {(bottom === "Jeans" || bottom === "Trousers") && (
                <g>
                    <path
                        d="M119 267 L181 267 L177 390 L151 390 L150 310 L145 390 L119 390Z"
                        fill={bottomColor}
                    />
                    <path
                        d="M150 270 L150 388"
                        stroke="#ffffff"
                        strokeWidth="2"
                        opacity=".45"
                    />
                    <path
                        d="M120 280 L180 280"
                        stroke="#ffffff"
                        strokeWidth="2"
                        opacity=".45"
                    />
                </g>
            )}

            {bottom === "Overalls" && (
                <g>
                    <path
                        d="M119 267 L181 267 L177 390 L151 390 L150 310 L145 390 L119 390Z"
                        fill={bottomColor}
                    />
                    {/* Bib and straps */}
                    <path
                        d="M126 230 L174 230 L178 270 L122 270Z"
                        fill={bottomColor}
                    />
                    <path
                        d="M126 202 L132 230 M174 202 L168 230"
                        stroke={bottomColor}
                        strokeWidth="5"
                        strokeLinecap="round"
                    />
                    <circle cx="132" cy="232" r="2.5" fill="#ffd700" />
                    <circle cx="168" cy="232" r="2.5" fill="#ffd700" />
                </g>
            )}

            {bottom === "Wide Leg Pants" && (
                <g>
                    <path
                        d="M117 267 L183 267 L195 390 L155 390 L150 310 L145 390 L105 390Z"
                        fill={bottomColor}
                    />
                    <path
                        d="M150 280 L150 390"
                        stroke="#ffffff"
                        strokeWidth="2"
                        opacity=".3"
                    />
                </g>
            )}

            {bottom === "Mini Skirt" && (
                <path
                    d="M116 263 Q150 277 184 263 L204 345 Q150 365 96 345Z"
                    fill={bottomColor}
                />
            )}

            {bottom === "Pleated Skirt" && (
                <g>
                    <path
                        d="M116 263 Q150 277 184 263 L210 348 Q150 370 90 348Z"
                        fill={bottomColor}
                    />
                    {[112, 130, 150, 170, 188].map((x) => (
                        <path
                            key={x}
                            d={`M150 278 L${x} 355`}
                            stroke="#ffffff"
                            strokeWidth="2"
                            opacity=".35"
                        />
                    ))}
                </g>
            )}

            {bottom === "Shorts" && (
                <path
                    d="M117 265 L183 265 L187 330 L153 330 L150 300 L147 330 L113 330Z"
                    fill={bottomColor}
                />
            )}

            {/* TOP CLOTHING */}
            {top === "T-Shirt" && (
                <path
                    d="M120 201 Q150 220 180 201 L199 222 L184 247 L178 270 L122 270 L116 247 L101 222Z"
                    fill={topColor}
                />
            )}

            {top === "Blouse" && (
                <g>
                    <path
                        d="M120 201 Q150 220 180 201 L197 223 L183 245 L178 270 L122 270 L117 245 L103 223Z"
                        fill={topColor}
                    />
                    <path
                        d="M120 201 Q150 237 180 201"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="4"
                    />
                    <path
                        d="M150 230 L150 270"
                        stroke="#ffffff"
                        strokeWidth="2"
                    />
                </g>
            )}

            {top === "Crop Top" && (
                <path
                    d="M120 201 Q150 220 180 201 L192 223 L180 248 L120 248 L108 223Z"
                    fill={topColor}
                />
            )}

            {top === "Sleeveless Top" && (
                <path
                    d="M130 198 L170 198 L183 220 L177 270 L123 270 L117 220Z"
                    fill={topColor}
                />
            )}

            {top === "Fancy Top" && (
                <g>
                    <path
                        d="M120 201 Q150 220 180 201 L196 225 L182 250 L178 270 L122 270 L118 250 L104 225Z"
                        fill={topColor}
                    />
                    <path
                        d="M120 205 Q150 235 180 205"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="4"
                    />
                    <circle cx="150" cy="242" r="5" fill="#f8d88b" />
                </g>
            )}

            {top === "Hoodie" && (
                <g>
                    {/* Cozy oversized hoodie */}
                    <path
                        d="M116 201 Q150 224 184 201 L202 225 L188 252 L182 274 L118 274 L112 252 L98 225Z"
                        fill={topColor}
                    />
                    {/* Kangaroo front pocket */}
                    <path
                        d="M130 248 L170 248 L166 270 L134 270Z"
                        fill="#00000018"
                    />
                    {/* Drawstrings */}
                    <path
                        d="M142 216 L142 238 M158 216 L158 238"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    <circle cx="142" cy="239" r="2" fill="#ffffff" />
                    <circle cx="158" cy="239" r="2" fill="#ffffff" />
                </g>
            )}

            {/* OUTERWEAR */}
            {outerwear === "Jacket" && (
                <g>
                    <path
                        d="M105 205 L120 199 L137 270 L115 270 L103 225Z"
                        fill={outerwearColor}
                    />
                    <path
                        d="M195 205 L180 199 L163 270 L185 270 L197 225Z"
                        fill={outerwearColor}
                    />
                    <path
                        d="M150 225 L150 268"
                        stroke="#ffffff"
                        strokeWidth="2"
                    />
                </g>
            )}

            {outerwear === "Cardigan" && (
                <g>
                    <path
                        d="M105 207 L122 200 L135 270 L115 270Z"
                        fill={outerwearColor}
                    />
                    <path
                        d="M195 207 L178 200 L165 270 L185 270Z"
                        fill={outerwearColor}
                    />
                    <path
                        d="M150 225 L150 268"
                        stroke="#ffffff"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                    />
                </g>
            )}
        </g>
    );
}
