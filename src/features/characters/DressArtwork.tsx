
type DressArtworkProps = {
    style: string;
    color: string;
};

export default function DressArtwork({ style, color }: DressArtworkProps) {

    const highlight = "#ffffff";

    const renderDress = () => {
        switch (style) {
            case "Princess Ball Gown":
                return (
                    <>
                        <path
                            d="M119 201 Q150 222 181 201 L193 269 Q150 281 107 269Z"
                            fill={color}
                        />
                        <path
                            d="M110 265 Q150 280 190 265 Q211 310 236 390 Q150 421 64 390 Q89 310 110 265Z"
                            fill={color}
                        />
                        <path
                            d="M110 265 Q150 280 190 265 Q211 310 236 390 Q150 421 64 390 Q89 310 110 265Z"
                            fill={highlight}
                            opacity=".12"
                        />
                        <path
                            d="M110 265 Q150 280 190 265"
                            fill="none"
                            stroke="#f8d88b"
                            strokeWidth="5"
                        />
                        <path
                            d="M150 285 Q145 340 150 405"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".3"
                            strokeWidth="3"
                        />
                        <path
                            d="M95 350 Q150 375 205 350"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".35"
                            strokeWidth="3"
                        />
                    </>
                );

            case "Classic A-Line Dress":
                return (
                    <>
                        <path
                            d="M120 201 Q150 220 180 201 L187 270 Q150 278 113 270Z"
                            fill={color}
                        />
                        <path
                            d="M113 265 Q150 276 187 265 L216 390 Q150 405 84 390Z"
                            fill={color}
                        />
                        <path
                            d="M120 202 Q150 238 180 202"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".65"
                            strokeWidth="4"
                        />
                        <path
                            d="M150 278 L150 397"
                            stroke={highlight}
                            strokeOpacity=".28"
                            strokeWidth="2"
                        />
                        <path
                            d="M105 350 Q150 368 195 350"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".3"
                            strokeWidth="3"
                        />
                    </>
                );

            case "Mermaid Gown":
                return (
                    <>
                        <path
                            d="M120 201 Q150 220 180 201 L187 270 Q150 278 113 270Z"
                            fill={color}
                        />
                        <path
                            d="M113 265 Q150 276 187 265 L178 348 Q174 369 192 383 Q150 407 108 383 Q126 369 122 348Z"
                            fill={color}
                        />
                        <path
                            d="M108 383 Q150 365 192 383 Q224 394 235 409 Q193 416 150 405 Q107 416 65 409 Q76 394 108 383Z"
                            fill={color}
                        />
                        <path
                            d="M120 202 Q150 237 180 202"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".65"
                            strokeWidth="4"
                        />
                        <path
                            d="M150 278 L150 385"
                            stroke={highlight}
                            strokeOpacity=".25"
                            strokeWidth="2"
                        />
                    </>
                );

            case "Party Dress":
                return (
                    <>
                        <path
                            d="M120 201 Q150 220 180 201 L187 267 Q150 278 113 267Z"
                            fill={color}
                        />
                        <path
                            d="M113 264 Q150 278 187 264 L211 355 Q150 374 89 355Z"
                            fill={color}
                        />
                        <path
                            d="M113 264 Q150 278 187 264"
                            fill="none"
                            stroke="#f7d88c"
                            strokeWidth="5"
                        />
                        <path
                            d="M95 340 Q150 355 205 340"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".35"
                            strokeWidth="3"
                        />
                        <circle cx="150" cy="294" r="4" fill="#f8d88b" />
                        <circle cx="139" cy="315" r="3" fill="#f8d88b" />
                        <circle cx="161" cy="330" r="3" fill="#f8d88b" />
                    </>
                );

            case "Casual T-Shirt and Jeans":
                return (
                    <>
                        {/* Jeans */}
                        <path
                            d="M119 267 L181 267 L177 390 L151 390 L148 310 L145 390 L119 390Z"
                            fill="#628dc7"
                        />
                        <path
                            d="M150 270 L150 388"
                            stroke="#dceaff"
                            strokeWidth="2"
                            opacity=".65"
                        />
                        <path
                            d="M120 280 L180 280"
                            stroke="#dceaff"
                            strokeWidth="2"
                            opacity=".5"
                        />
                        {/* T-shirt */}
                        <path
                            d="M120 201 Q150 220 180 201 L199 222 L184 247 L178 270 L122 270 L116 247 L101 222Z"
                            fill={color}
                        />
                        <path
                            d="M120 201 Q150 237 180 201"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".6"
                            strokeWidth="4"
                        />
                    </>
                );

            case "Cute Skirt Outfit":
                return (
                    <>
                        {/* Skirt */}
                        <path
                            d="M116 263 Q150 274 184 263 L205 340 Q150 359 95 340Z"
                            fill={color}
                        />
                        <path
                            d="M95 340 Q150 359 205 340"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".45"
                            strokeWidth="3"
                        />
                        {/* Top */}
                        <path
                            d="M120 201 Q150 220 180 201 L193 265 Q150 276 107 265Z"
                            fill={color}
                        />
                        <path
                            d="M120 201 Q150 236 180 201"
                            fill="none"
                            stroke={highlight}
                            strokeWidth="4"
                        />
                        <path
                            d="M116 265 Q150 274 184 265"
                            fill="none"
                            stroke="#f7d88c"
                            strokeWidth="4"
                        />
                    </>
                );

            case "Fantasy Fairy Dress":
                return (
                    <>
                        <path
                            d="M120 201 Q150 220 180 201 L188 269 Q150 280 112 269Z"
                            fill={color}
                        />
                        <path
                            d="M112 265 Q150 280 188 265 L225 390 Q150 414 75 390Z"
                            fill={color}
                        />
                        <path
                            d="M112 265 Q150 280 188 265 L225 390 Q150 414 75 390Z"
                            fill={highlight}
                            opacity=".12"
                        />
                        <path
                            d="M120 202 Q150 238 180 202"
                            fill="none"
                            stroke="#f8e5a0"
                            strokeWidth="4"
                        />
                        <path
                            d="M100 330 Q150 360 200 330"
                            fill="none"
                            stroke={highlight}
                            strokeOpacity=".4"
                            strokeWidth="3"
                        />
                        <path
                            d="M150 280 L150 400"
                            stroke={highlight}
                            strokeOpacity=".3"
                            strokeWidth="2"
                        />
                        <circle cx="130" cy="300" r="3" fill="#fff4bd" />
                        <circle cx="172" cy="320" r="3" fill="#fff4bd" />
                        <circle cx="145" cy="355" r="3" fill="#fff4bd" />
                    </>
                );

            case "Royal Evening Gown":
                return (
                    <>
                        <path
                            d="M119 201 Q150 220 181 201 L190 271 Q150 281 110 271Z"
                            fill={color}
                        />
                        <path
                            d="M110 267 Q150 280 190 267 L224 395 Q150 414 76 395Z"
                            fill={color}
                        />
                        <path
                            d="M119 202 Q150 238 181 202"
                            fill="none"
                            stroke="#f4d38a"
                            strokeWidth="4"
                        />
                        <path
                            d="M110 268 Q150 280 190 268"
                            fill="none"
                            stroke="#f4d38a"
                            strokeWidth="4"
                        />
                        <path
                            d="M150 280 L150 400"
                            stroke={highlight}
                            strokeOpacity=".25"
                            strokeWidth="2"
                        />
                        <path
                            d="M92 355 Q150 379 208 355"
                            fill="none"
                            stroke="#f4d38a"
                            strokeWidth="2"
                        />
                        <circle cx="150" cy="246" r="4" fill="#f4d38a" />
                    </>
                );

            default:
                return null;
        }
    };

    return (
        <g>
            {renderDress()}
        </g>
    );
}
