let
  nixpkgs = fetchTarball "https://github.com/NixOS/nixpkgs/archive/nixpkgs-unstable.tar.gz";
  pkgs = import nixpkgs { config = {}; overlays = []; };
in

pkgs.mkShell {
  name = "Sell Notes Project";

  buildInputs = with pkgs; [
    bun
    lazydocker
  ];

  shellHook = ''
    echo "Start developing"
  '';
}
