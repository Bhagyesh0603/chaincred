// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title ChainCred
/// @dev A simple contract to mint developer credentials on-chain
contract ChainCred {
    uint256 public nextCredentialId;

    struct Credential {
        uint256 id;
        address developer;
        string title;
        uint256 score;
        string repoUrl;
        string skillsJson; // Storing as JSON string for simplicity in PoC
    }

    mapping(uint256 => Credential) public credentials;
    mapping(address => uint256[]) public userCredentials;

    event CredentialMinted(uint256 indexed id, address indexed developer, uint256 score);

    /// @notice Mint a new credential based on AI review
    /// @dev In a production environment, this should be restricted (e.g., only the backend can mint to prevent users from faking scores)
    function mintCredential(
        address _developer,
        string memory _title,
        uint256 _score,
        string memory _repoUrl,
        string memory _skillsJson
    ) public returns (uint256) {
        uint256 currentId = nextCredentialId++;

        credentials[currentId] = Credential({
            id: currentId,
            developer: _developer,
            title: _title,
            score: _score,
            repoUrl: _repoUrl,
            skillsJson: _skillsJson
        });

        userCredentials[_developer].push(currentId);

        emit CredentialMinted(currentId, _developer, _score);

        return currentId;
    }

    /// @notice Get all credentials for a specific developer
    function getCredentialsByDeveloper(address _developer) public view returns (uint256[] memory) {
        return userCredentials[_developer];
    }
}
